makeLesson("S084", {
  "scripts": [
    [
      0,
      [
        "receive",
        "Viết"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "set",
        "Khớp",
        0
      ],
      [
        "repeat",
        3,
        [
          [
            "set",
            "Mã",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Khách"
            ]
          ],
          [
            "add",
            "i",
            1
          ],
          [
            "set",
            "GiờTạm",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Khách"
            ]
          ],
          [
            "add",
            "i",
            1
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Mã"
              ],
              [
                "var",
                "Số"
              ]
            ],
            [
              [
                "set",
                "Tên",
                [
                  "item",
                  [
                    "var",
                    "Mã"
                  ],
                  "Tên"
                ]
              ],
              [
                "set",
                "Giờ",
                [
                  "var",
                  "GiờTạm"
                ]
              ],
              [
                "add",
                "Khớp",
                1
              ]
            ]
          ]
        ]
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Khớp"
          ],
          1
        ],
        [
          [
            "set",
            "Lời",
            [
              "join",
              [
                "join",
                [
                  "var",
                  "Tên"
                ],
                " giờ "
              ],
              [
                "var",
                "Giờ"
              ]
            ]
          ],
          [
            "send",
            "Trao"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Khóa",
        0
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "set",
        "Khớp",
        0
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "set",
        "Tên",
        ""
      ],
      [
        "set",
        "Lời",
        ""
      ],
      [
        "set",
        "Biển",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "say",
        "Chọn khách"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Số",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "Số"
            ],
            3
          ]
        ]
      ],
      [
        "say",
        [
          "item",
          [
            "var",
            "Số"
          ],
          "Tên"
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
            "var",
            "Số"
          ],
          0
        ],
        [
          [
            "say",
            "Chưa chọn"
          ]
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Khóa"
              ],
              0
            ],
            [
              [
                "set",
                "Khóa",
                1
              ],
              [
                "send",
                "Viết"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        10,
        -40
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      3,
      [
        "receive",
        "Trao"
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "glide",
        0.4,
        80,
        20
      ],
      [
        "push",
        [
          "var",
          "Giờ"
        ],
        "Dãy"
      ],
      [
        "send",
        "Nhận"
      ]
    ],
    [
      1,
      [
        "receive",
        "Nhận"
      ],
      [
        "say",
        [
          "var",
          "Lời"
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Nhận"
      ],
      [
        "set",
        "Biển",
        [
          "var",
          "Giờ"
        ]
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Số",
    "Khớp",
    "Giờ",
    "Tên",
    "Lời",
    "i",
    "Mã",
    "GiờTạm",
    "Biển"
  ],
  "lists": {
    "Dãy": [],
    "Khách": [
      1,
      9,
      2,
      10,
      3,
      14
    ],
    "Tên": [
      "An",
      "Bình",
      "Hà"
    ]
  },
  "hiddenVars": [
    "Khóa",
    "i",
    "Mã",
    "GiờTạm"
  ],
  "bugs": [
    {
      "path": [
        0,
        4,
        2,
        4,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Giờ",
        9
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Khóa": 1,
    "Số": 2,
    "Khớp": 1,
    "Giờ": 10,
    "Tên": "Bình",
    "Lời": "Bình giờ 10",
    "Biển": 10,
    "list": "10",
    "say": "Bình giờ 10"
  },
  "hint": "Giờ cố định:Đặt Giờ bằng 9 thay vì giờ tìm được.",
  "positions": [
    [
      -40,
      0
    ],
    [
      80,
      20
    ],
    [
      -130,
      60
    ],
    [
      10,
      -40
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36,
    40
  ],
  "layers": [
    4,
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Thẻ số để chọn lần lượt khách 1 An, 2 Bình, 3 Hà. Bấm Bạn nhỏ: tra giờ tương ứng 9, 10, 14, ghép tên thật trên thư. Lá thư lướt tới khách, người nhận xác nhận. Chưa chọn thì nhắc.",
    "call": "Khách xác nhận lời mời riêng",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 1,
          "Số": 2,
          "Khớp": 1,
          "Giờ": 10,
          "Tên": "Bình",
          "Lời": "Bình giờ 10",
          "Biển": 10,
          "list": "10",
          "say": "Bình giờ 10"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 1,
          "Số": 1,
          "Khớp": 1,
          "Giờ": 9,
          "Tên": "An",
          "Lời": "An giờ 9",
          "Biển": 9,
          "list": "9",
          "say": "An giờ 9"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 1,
          "Số": 3,
          "Khớp": 1,
          "Giờ": 14,
          "Tên": "Hà",
          "Lời": "Hà giờ 14",
          "Biển": 14,
          "list": "14",
          "say": "Hà giờ 14"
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
          "Số": 0,
          "Khóa": 0,
          "Giờ": 0,
          "say": "Chưa chọn"
        }
      }
    ]
  },
  "dense": true
});
