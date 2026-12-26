makeLesson("S330", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Chọn",
        0
      ],
      [
        "set",
        "Cặp",
        0
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        -90,
        60
      ],
      [
        "wear",
        "Một"
      ],
      [
        "show"
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        -90,
        -35
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        90,
        60
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        90,
        -35
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Chọn"
          ],
          0
        ],
        [
          [
            "set",
            "Chọn",
            1
          ],
          [
            "set",
            "Loại",
            [
              "pos"
            ]
          ],
          [
            "set",
            "Hàng",
            [
              "height"
            ]
          ]
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Loại"
              ],
              [
                "pos"
              ]
            ],
            [
              [
                "if",
                [
                  "not",
                  [
                    "=",
                    [
                      "var",
                      "Hàng"
                    ],
                    [
                      "height"
                    ]
                  ]
                ],
                [
                  [
                    "add",
                    "Cặp",
                    1
                  ],
                  [
                    "send",
                    "Dọn"
                  ]
                ]
              ]
            ]
          ],
          [
            "set",
            "Chọn",
            0
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Dọn"
      ],
      [
        "if",
        [
          "=",
          [
            "pos"
          ],
          [
            "var",
            "Loại"
          ]
        ],
        [
          [
            "hide"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Dọn"
      ],
      [
        "say",
        [
          "join",
          "Đôi mật ",
          [
            "var",
            "Cặp"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Loại",
    "Hàng",
    "Chọn",
    "Cặp"
  ],
  "lists": {},
  "hiddenVars": [
    "Loại",
    "Hàng"
  ],
  "bugs": [
    {
      "path": [
        2,
        2,
        3,
        0,
        2,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Hàng"
        ],
        [
          "height"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Cặp": 1,
    "Chọn": 0,
    "flowerCount": 2
  },
  "hint": "Hàng mới:Thử xếp thêm một cặp màu khác.",
  "positions": [
    [
      -165,
      -115
    ],
    [
      -50,
      -135
    ],
    [
      -90,
      60
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    26,
    65
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bốn hoa xếp hai hàng. Hai hoa bên trái màu nhạt, hai bên phải màu đỏ. Bấm hoa thứ nhất, rồi hoa thứ hai. Chỉ khi cùng loại màu và khác hàng thì dọn đôi, Ong tăng một cặp mật. Nếu sai, chọn lại từ đầu.",
    "call": "Ong mang về từng đôi mật hợp lệ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -90,
              60
            ],
            "name": "Hoa"
          },
          {
            "point": [
              -90,
              -35
            ],
            "name": "Hoa"
          }
        ],
        "expect": {
          "Cặp": 1,
          "Chọn": 0,
          "flowerCount": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -90,
              60
            ],
            "name": "Hoa"
          },
          {
            "point": [
              90,
              60
            ],
            "name": "Hoa"
          }
        ],
        "expect": {
          "Cặp": 0,
          "Chọn": 0,
          "flowerCount": 4
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -90,
              -35
            ],
            "name": "Hoa"
          },
          {
            "point": [
              -90,
              -35
            ],
            "name": "Hoa"
          }
        ],
        "expect": {
          "Cặp": 0,
          "flowerCount": 4
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -90,
              60
            ],
            "name": "Hoa"
          },
          {
            "point": [
              -90,
              -35
            ],
            "name": "Hoa"
          },
          {
            "point": [
              90,
              60
            ],
            "name": "Hoa"
          },
          {
            "point": [
              90,
              -35
            ],
            "name": "Hoa"
          }
        ],
        "expect": {
          "Cặp": 2,
          "flowerCount": 0
        }
      }
    ]
  },
  "printCompact": true
});
