makeLesson("S496", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Cân",
        0
      ],
      [
        "set",
        "Kiện",
        0
      ],
      [
        "set",
        "Đầu",
        1
      ],
      [
        "set",
        "Tổng",
        0
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "set",
        "Chuyến",
        0
      ],
      [
        "set",
        "Xong",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Chuyến"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        2
      ],
      [
        "send",
        "Kiện"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        4
      ],
      [
        "send",
        "Kiện"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        6
      ],
      [
        "send",
        "Kiện"
      ]
    ],
    [
      0,
      [
        "receive",
        "Kiện"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Xong"
          ],
          0
        ],
        [
          [
            "if",
            [
              "hoặc",
              [
                ">",
                [
                  "+",
                  [
                    "var",
                    "Cân"
                  ],
                  [
                    "var",
                    "Chọn"
                  ]
                ],
                10
              ],
              [
                "=",
                [
                  "var",
                  "Kiện"
                ],
                3
              ]
            ],
            [
              [
                "send",
                "Chốt"
              ]
            ]
          ],
          [
            "add",
            "Số",
            1
          ],
          [
            "add",
            "Tổng",
            [
              "var",
              "Chọn"
            ]
          ],
          [
            "add",
            "Cân",
            [
              "var",
              "Chọn"
            ]
          ],
          [
            "add",
            "Kiện",
            1
          ],
          [
            "push",
            [
              "var",
              "Chọn"
            ],
            "Dãy"
          ],
          [
            "say",
            [
              "join",
              "Xe ",
              [
                "var",
                "Cân"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Chốt"
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Kiện"
          ],
          0
        ],
        [
          [
            "push",
            [
              "join",
              [
                "join",
                [
                  "var",
                  "Đầu"
                ],
                [
                  "join",
                  "→",
                  [
                    "var",
                    "Số"
                  ]
                ]
              ],
              [
                "join",
                ":",
                [
                  "-",
                  10,
                  [
                    "var",
                    "Cân"
                  ]
                ]
              ]
            ],
            "Chuyến"
          ],
          [
            "add",
            "Chuyến",
            1
          ],
          [
            "set",
            "Đầu",
            [
              "+",
              [
                "var",
                "Số"
              ],
              1
            ]
          ],
          [
            "set",
            "Cân",
            0
          ],
          [
            "set",
            "Kiện",
            0
          ]
        ]
      ]
    ],
    [
      5,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Xong"
          ],
          0
        ],
        [
          [
            "send",
            "Chốt"
          ],
          [
            "set",
            "Xong",
            1
          ],
          [
            "send",
            "Đã xong"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Đã xong"
      ],
      [
        "say",
        "Đã chốt chuyến"
      ]
    ]
  ],
  "vars": [
    "Cân",
    "Kiện",
    "Đầu",
    "Tổng",
    "Số",
    "Chọn",
    "Chuyến",
    "Xong"
  ],
  "lists": {
    "Dãy": [],
    "Chuyến": []
  },
  "hiddenVars": [
    "Chọn"
  ],
  "bugs": [
    {
      "path": [
        4,
        2,
        2,
        0,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "+",
          [
            "var",
            "Cân"
          ],
          [
            "var",
            "Chọn"
          ]
        ],
        12
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Tổng": 18,
    "Số": 5,
    "Chuyến": 3,
    "Kiện": 0,
    "tripList": "1→1:4,2→4:0,5→5:8",
    "list": "6,6,2,2,2"
  },
  "hint": "Xe nhỏ:Đổi sức chở thành 8kg.",
  "positions": [
    [
      -180,
      -110
    ],
    [
      180,
      -110
    ],
    [
      -130,
      35
    ],
    [
      0,
      35
    ],
    [
      130,
      35
    ],
    [
      0,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    100,
    100,
    100,
    100
  ],
  "layers": [
    3,
    3,
    3,
    3,
    3,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Xe tối đa 10 kg và 3 kiện. Bấm kiện 2/4/6 kg theo thứ tự đến, không đổi thứ tự. Nếu kiện tiếp vượt cân hay đủ 3 kiện, chốt chuyến cũ rồi đưa kiện mới lên xe. Nút Xong chốt xe cuối, phiếu ghi đầu→cuối:dư kg. Cờ xanh mở ngày mới.",
    "call": "Phiếu mỗi chuyến ghi kiện đầu, cuối và cân dư",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 4
          },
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
            "actor": 5
          }
        ],
        "expect": {
          "Tổng": 18,
          "Số": 5,
          "Chuyến": 3,
          "Kiện": 0,
          "tripList": "1→1:4,2→4:0,5→5:8",
          "list": "6,6,2,2,2"
        }
      },
      {
        "kind": "timeline",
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
            "actor": 2
          },
          {
            "actor": 5
          }
        ],
        "expect": {
          "Tổng": 8,
          "Chuyến": 2,
          "tripList": "1→3:4,4→4:8"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 5
          }
        ],
        "expect": {
          "Tổng": 14,
          "Chuyến": 2,
          "tripList": "1→2:0,3→3:6"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      100,
      95
    ],
    "Chuyến": [
      320,
      6,
      155,
      110
    ]
  },
  "varPositions": {
    "Cân": [
      115,
      6
    ],
    "Kiện": [
      215,
      6
    ],
    "Tổng": [
      115,
      34
    ],
    "Số": [
      215,
      34
    ],
    "Chuyến": [
      115,
      62
    ]
  },
  "printCompact": true
});
