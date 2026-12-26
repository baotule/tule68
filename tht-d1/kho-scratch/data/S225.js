makeLesson("S225", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Chọn",
        5
      ],
      [
        "set",
        "Đối",
        0
      ],
      [
        "set",
        "Trái",
        0
      ],
      [
        "set",
        "Phải",
        0
      ],
      [
        "say",
        "Chọn trang"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        [
          "+",
          5,
          [
            "mod",
            [
              "-",
              [
                "var",
                "Chọn"
              ],
              4
            ],
            4
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Trang ",
          [
            "var",
            "Chọn"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "mod",
            [
              "var",
              "Chọn"
            ],
            2
          ],
          0
        ],
        [
          [
            "set",
            "Đối",
            [
              "+",
              [
                "var",
                "Chọn"
              ],
              1
            ]
          ],
          [
            "set",
            "Trái",
            [
              "var",
              "Chọn"
            ]
          ],
          [
            "set",
            "Phải",
            [
              "var",
              "Đối"
            ]
          ]
        ],
        [
          [
            "set",
            "Đối",
            [
              "-",
              [
                "var",
                "Chọn"
              ],
              1
            ]
          ],
          [
            "set",
            "Phải",
            [
              "var",
              "Chọn"
            ]
          ],
          [
            "set",
            "Trái",
            [
              "var",
              "Đối"
            ]
          ]
        ]
      ],
      [
        "either",
        [
          "hoặc",
          [
            "<",
            [
              "var",
              "Đối"
            ],
            5
          ],
          [
            ">",
            [
              "var",
              "Đối"
            ],
            8
          ]
        ],
        [
          [
            "send",
            "Đóng"
          ],
          [
            "say",
            "Thiếu trang"
          ]
        ],
        [
          [
            "send",
            "Mở"
          ],
          [
            "say",
            [
              "join",
              "Mở ",
              [
                "var",
                "Đối"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "receive",
        "Đóng"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "receive",
        "Mở"
      ],
      [
        "wear",
        "Hai"
      ]
    ]
  ],
  "vars": [
    "Chọn",
    "Đối",
    "Trái",
    "Phải"
  ],
  "lists": {
    "Dãy": [
      5,
      6,
      7,
      8
    ]
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        2,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Đối",
        [
          "-",
          [
            "var",
            "Chọn"
          ],
          1
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Chọn": 6,
    "Đối": 7,
    "Trái": 6,
    "Phải": 7,
    "thirdWear": 2,
    "say": "Mở 7"
  },
  "hint": "Trừ nhầm:Đổi cộng thành trừ ở nhánh chẵn.",
  "positions": [
    [
      -40,
      10
    ],
    [
      100,
      -65
    ],
    [
      20,
      -45
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    48
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ để chọn trang 5, 6, 7 hoặc 8. Bấm Cú: trang chẵn nằm trái, trang lẻ nằm phải; tìm trang kề và kiểm có trong sách. Nếu thiếu trang (5 hoặc 8), sách đóng. Nếu có thì hiện số trái/phải.",
    "call": "Mở đúng cặp trang kề nhau",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Chọn": 6,
          "Đối": 7,
          "Trái": 6,
          "Phải": 7,
          "thirdWear": 2,
          "say": "Mở 7"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Chọn": 7,
          "Đối": 6,
          "Trái": 6,
          "Phải": 7,
          "thirdWear": 2,
          "say": "Mở 6"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Chọn": 5,
          "Đối": 4,
          "thirdWear": 1,
          "say": "Thiếu trang"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Chọn": 8,
          "Đối": 9,
          "thirdWear": 1,
          "say": "Thiếu trang"
        }
      }
    ]
  }
});
