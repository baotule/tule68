makeLesson("S388", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Ngưỡng",
        2
      ],
      [
        "set",
        "Nghỉ",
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
        "Trước",
        0
      ],
      [
        "reset"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Ngưỡng",
        [
          "-",
          3,
          [
            "var",
            "Ngưỡng"
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Ngưỡng ",
          [
            "var",
            "Ngưỡng"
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
        "Chọn",
        1
      ],
      [
        "send",
        "Nối"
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
        2
      ],
      [
        "send",
        "Nối"
      ]
    ],
    [
      3,
      [
        "receive",
        "Nối"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Chọn"
          ],
          [
            "var",
            "Trước"
          ]
        ],
        [
          [
            "say",
            "Chọn bông khác"
          ]
        ],
        [
          [
            "set",
            "Nghỉ",
            [
              "timer"
            ]
          ],
          [
            "reset"
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Nay"
              ],
              0
            ],
            [
              [
                "set",
                "Nay",
                1
              ]
            ],
            [
              [
                "either",
                [
                  ">",
                  [
                    "var",
                    "Nghỉ"
                  ],
                  [
                    "var",
                    "Ngưỡng"
                  ]
                ],
                [
                  [
                    "set",
                    "Nay",
                    1
                  ]
                ],
                [
                  [
                    "add",
                    "Nay",
                    1
                  ]
                ]
              ]
            ]
          ],
          [
            "set",
            "Trước",
            [
              "var",
              "Chọn"
            ]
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
              ]
            ]
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Chọn"
              ],
              1
            ],
            [
              [
                "go",
                -70,
                15
              ],
              [
                "wear",
                "Một"
              ]
            ],
            [
              [
                "go",
                70,
                15
              ],
              [
                "wear",
                "Hai"
              ]
            ]
          ],
          [
            "say",
            [
              "join",
              "Chuỗi ",
              [
                "var",
                "Nay"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Ngưỡng",
    "Nghỉ",
    "Nay",
    "Dài",
    "Chọn",
    "Trước"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Chọn"
  ],
  "bugs": [
    {
      "path": [
        4,
        2,
        3,
        2,
        3,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "var",
          "Nghỉ"
        ],
        [
          "var",
          "Ngưỡng"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Ngưỡng": 2,
    "Nay": 1,
    "Dài": 3,
    "Trước": 2,
    "fourthX": 70,
    "say": "Chuỗi 1"
  },
  "hint": "Đảo ngưỡng:Đổi > thành <.",
  "positions": [
    [
      -120,
      -65
    ],
    [
      120,
      -65
    ],
    [
      155,
      65
    ],
    [
      0,
      15
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36,
    48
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
    "guide": "Bấm Thẻ số chọn ngưỡng 1 hoặc 2 giây. Bấm Ong và Bướm luân phiên để nối bông; nếu khoảng nghỉ không vượt ngưỡng thì tăng chuỗi, nghỉ lâu thì bắt đầu lại từ 1. Không tính hai lần bấm cùng bông. Giữ kỷ lục Dài.",
    "call": "Hiện chuỗi liên tục dài nhất trong mùa",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 0.4
          },
          {
            "actor": 1
          },
          {
            "delay": 0.4
          },
          {
            "actor": 0
          },
          {
            "delay": 2.6
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Ngưỡng": 2,
          "Nay": 1,
          "Dài": 3,
          "Trước": 2,
          "fourthX": 70,
          "say": "Chuỗi 1"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 0.3
          },
          {
            "actor": 0
          },
          {
            "delay": 0.3
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Ngưỡng": 2,
          "Nay": 2,
          "Dài": 2,
          "Trước": 2,
          "fourthX": 70,
          "say": "Chuỗi 2"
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
            "delay": 1.4
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Ngưỡng": 1,
          "Nay": 1,
          "Dài": 1,
          "Trước": 2,
          "fourthX": 70,
          "say": "Chuỗi 1"
        }
      }
    ]
  },
  "dense": true
});
