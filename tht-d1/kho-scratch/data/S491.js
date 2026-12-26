makeLesson("S491", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Giới",
        2
      ],
      [
        "set",
        "Nay",
        0
      ],
      [
        "set",
        "Dài",
        0
      ],
      [
        "set",
        "Đầu",
        0
      ],
      [
        "go",
        -65,
        -60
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
            "Giới"
          ],
          4
        ],
        [
          [
            "set",
            "Giới",
            1
          ]
        ],
        [
          [
            "set",
            "Giới",
            [
              "×",
              [
                "var",
                "Giới"
              ],
              2
            ]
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
        "set",
        "i",
        0
      ],
      [
        "set",
        "Nay",
        0
      ],
      [
        "set",
        "Dài",
        0
      ],
      [
        "set",
        "Đầu",
        0
      ],
      [
        "repeat",
        [
          "length",
          "Dãy"
        ],
        [
          [
            "add",
            "i",
            1
          ],
          [
            "set",
            "Sóng",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Dãy"
            ]
          ],
          [
            "either",
            [
              ">",
              [
                "var",
                "Sóng"
              ],
              [
                "var",
                "Giới"
              ]
            ],
            [
              [
                "set",
                "Nay",
                0
              ],
              [
                "send",
                "Gợn"
              ]
            ],
            [
              [
                "add",
                "Nay",
                1
              ],
              [
                "send",
                "Êm"
              ],
              [
                "if",
                [
                  ">",
                  [
                    "var",
                    "Nay"
                  ],
                  [
                    "var",
                    "Dài"
                  ]
                ],
                [
                  [
                    "set",
                    "Dài",
                    [
                      "var",
                      "Nay"
                    ]
                  ],
                  [
                    "set",
                    "Đầu",
                    [
                      "+",
                      [
                        "-",
                        [
                          "var",
                          "i"
                        ],
                        [
                          "var",
                          "Nay"
                        ]
                      ],
                      1
                    ]
                  ]
                ]
              ]
            ]
          ],
          [
            "go",
            [
              "-",
              [
                "×",
                25,
                [
                  "var",
                  "i"
                ]
              ],
              130
            ],
            [
              "-",
              70,
              [
                "×",
                12,
                [
                  "var",
                  "Sóng"
                ]
              ]
            ]
          ],
          [
            "wait",
            0.12
          ]
        ]
      ],
      [
        "go",
        -65,
        -60
      ],
      [
        "say",
        [
          "join",
          [
            "join",
            "Đầu ",
            [
              "var",
              "Đầu"
            ]
          ],
          [
            "join",
            " dài ",
            [
              "var",
              "Dài"
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      1,
      [
        "receive",
        "Êm"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      1,
      [
        "receive",
        "Gợn"
      ],
      [
        "wear",
        "Một"
      ]
    ]
  ],
  "vars": [
    "Giới",
    "Nay",
    "Dài",
    "Đầu",
    "i",
    "Sóng"
  ],
  "lists": {
    "Dãy": [
      1,
      4,
      2,
      1,
      1,
      5,
      1,
      1
    ]
  },
  "hiddenVars": [
    "i"
  ],
  "bugs": [
    {
      "path": [
        2,
        6,
        2,
        2,
        3,
        2,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Đầu",
        [
          "var",
          "i"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giới": 2,
    "Dài": 3,
    "Đầu": 3,
    "Nay": 2,
    "say": "Đầu 3 dài 3"
  },
  "hint": "Lưu điểm cuối:Đổi Đầu thành i.",
  "positions": [
    [
      -65,
      -60
    ],
    [
      120,
      -125
    ],
    [
      30,
      105
    ],
    [
      -35,
      70
    ]
  ],
  "upright": true,
  "sizes": [
    40,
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
    "guide": "Đồng hồ chọn giới hạn 1/2/4, mặc định 2. Bấm Thuyền: đọc 8 lần đo trong Dãy; mỗi giá trị ≤ Giới nối tiếp chuỗi, lớn hơn thì ngắt. Chỉ cập nhật Dài và Đầu khi tìm thấy chuỗi dài hơn; nếu bằng nhau giữ đoạn đầu tiên. Cá đổi dáng theo nhịp sóng.",
    "call": "Chỉ thời điểm đầu và độ dài đoạn biển êm nhất",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Giới": 2,
          "Dài": 3,
          "Đầu": 3,
          "Nay": 2,
          "say": "Đầu 3 dài 3"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Giới": 4,
          "Dài": 5,
          "Đầu": 1,
          "Nay": 2,
          "say": "Đầu 1 dài 5"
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
            "actor": 0
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Giới": 1,
          "Dài": 2,
          "Đầu": 4,
          "Nay": 2,
          "say": "Đầu 4 dài 2"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      350,
      8,
      125,
      245
    ]
  },
  "dense": true,
  "printCompact": true
});
